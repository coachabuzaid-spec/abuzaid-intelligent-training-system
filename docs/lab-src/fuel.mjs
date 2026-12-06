function finite(name,v,min,max=Infinity){if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError(name+' out of range');return v;}
export function estimateRestingEnergy({weightKg,heightCm,ageYears,equationVariant}) {
  finite('weightKg',weightKg,1);finite('heightCm',heightCm,1);finite('ageYears',ageYears,18);
  if(!['male','female'].includes(equationVariant)) throw new RangeError('Choose an explicit Mifflin–St Jeor equation variant');
  const kcal=10*weightKg+6.25*heightCm-5*ageYears+(equationVariant==='male'?5:-161);
  if(!Number.isFinite(kcal)||kcal<=0)throw new RangeError('Equation produced a nonpositive estimate; verify input');
  return {kcal,method:'Mifflin–St Jeor',estimated:true};
}
export function estimateDailyEnergy(restingKcal,activityFactor){finite('restingKcal',restingKcal,1);finite('activityFactor',activityFactor,1,3);const kcal=restingKcal*activityFactor;if(!Number.isFinite(kcal))throw new RangeError('overflow');return {kcal,estimated:true,activityFactor};}
export function macroEnergy({proteinG,carbsG,fatG}){finite('proteinG',proteinG,0);finite('carbsG',carbsG,0);finite('fatG',fatG,0);const kcal=4*proteinG+4*carbsG+9*fatG;if(!Number.isFinite(kcal))throw new RangeError('overflow');return kcal;}
export function allocateMacros({energyKcal,proteinG,fatG}){finite('energyKcal',energyKcal,1);const remainder=energyKcal-macroEnergy({proteinG,carbsG:0,fatG});if(remainder<0)throw new RangeError('Protein and fat exceed energy budget');return {proteinG,fatG,carbsG:remainder/4,energyKcal};}
