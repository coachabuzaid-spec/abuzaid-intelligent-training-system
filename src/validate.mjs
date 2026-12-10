const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const positiveInt = value => Number.isSafeInteger(value) && value > 0;
const nonnegative = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
export function validatePlan(plan) {
  const issues = [];
  const add = (path, code, message) => issues.push({path, code, message});
  const result = () => ({ structurallyValid: issues.length === 0, requiresHumanReview: true, issues });
  if (!isObject(plan)) { add('$','TYPE','Plan must be an object.'); return result(); }
  const profile = plan.profile;
  if (!isObject(profile)) add('profile','REQUIRED','A client profile is required.');
  else {
    for (const key of ['goal','experience','healthContext','recoveryContext']) {
      if (!nonempty(profile[key])) add('profile.'+key,'REQUIRED','Provide context or explicitly label uncertainty.');
    }
    if (!positiveInt(profile.availableDays) || profile.availableDays > 7)
      add('profile.availableDays','RANGE','Available days must be an integer from 1 to 7.');
    if (!Array.isArray(profile.equipment) || profile.equipment.length === 0 || !Array.from(profile.equipment).every(nonempty))
      add('profile.equipment','REQUIRED','List available equipment; bodyweight is valid.');
  }
  for (const key of ['assessment','strategy','volumeAnalysis','fatigueAnalysis','progression','performanceTesting','rationale','adjustmentRules']) {
    if (!nonempty(plan[key])) add(key,'REQUIRED','Provide a documented explanation.');
  }
  if (plan.status !== 'draft') add('status','DRAFT_ONLY','An AITS plan must remain a draft pending human review.');
  if (!Array.isArray(plan.sessions) || !plan.sessions.length) add('sessions','REQUIRED','At least one session is required.');
  else {
    const days = new Set();
    Array.from(plan.sessions).forEach((session, i) => {
      const p = 'sessions.'+i;
      if (!isObject(session)) { add(p,'TYPE','Session must be an object.'); return; }
      if (!positiveInt(session.day) || session.day > 7) add(p+'.day','RANGE','Use a day number 1–7.');
      else days.add(session.day);
      if (!nonempty(session.objective)) add(p+'.objective','REQUIRED','Specify a session objective.');
      if (!Array.isArray(session.exercises) || !session.exercises.length) {add(p+'.exercises','REQUIRED','At least one exercise is required.'); return;}
      Array.from(session.exercises).forEach((e,j) => {
        const q = p+'.exercises.'+j;
        if (!isObject(e)) {add(q,'TYPE','Exercise must be an object.'); return;}
        for (const k of ['name','objective','rationale','dose','intensity','progression','fatigueCost','metric'])
          if (!nonempty(e[k])) add(q+'.'+k,'REQUIRED','Specify '+k+'.');
        if (!positiveInt(e.sets)) add(q+'.sets','RANGE','Sets must be a positive integer.');
        if (!nonnegative(e.restSeconds)) add(q+'.restSeconds','RANGE','Rest must be finite and nonnegative.');
        if (e.rir !== undefined && (!nonnegative(e.rir) || e.rir > 10)) add(q+'.rir','RANGE','RIR must be between 0 and 10.');
        if (e.rpe !== undefined && (typeof e.rpe !== 'number' || !Number.isFinite(e.rpe) || e.rpe < 1 || e.rpe > 10)) add(q+'.rpe','RANGE','RPE must be between 1 and 10.');
      });
    });
    if (positiveInt(profile?.availableDays) && days.size > profile.availableDays)
      add('sessions','SCHEDULE','Training days exceed reported availability.');
  }
  return result();
}


// Describe documented weekly set counts, not stimulus, effective sets or medical suitability.
export function summarizePlanStructure(plan){
 const validation=validatePlan(plan);
 if(!validation.structurallyValid)return {...validation,summary:null};
 let plannedSets=0,exerciseEntries=0;
 const byDay=new Map();
 for(const session of plan.sessions){
  const row=byDay.get(session.day)??{day:session.day,sessions:0,exerciseEntries:0,plannedSets:0};row.sessions++;
  for(const e of session.exercises){
   plannedSets+=e.sets;row.plannedSets+=e.sets;exerciseEntries++;row.exerciseEntries++;
   if(!Number.isSafeInteger(plannedSets))throw new RangeError('planned set count overflow');
  }
  byDay.set(session.day,row);
 }
 return {...validation,summary:{trainingDays:byDay.size,availableDays:plan.profile.availableDays,sessionCount:plan.sessions.length,exerciseEntries,plannedSets,byDay:[...byDay.values()].sort((a,b)=>a.day-b.day),scope:'documented planned sets only'}};
}
