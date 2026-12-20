export async function dispatch(workers,jobs){
  if(!workers.length)throw Error('No workers');
  const output=[];
  let next=0;
  await Promise.all(workers.map(async run=>{
    while(next<jobs.length){
      const index=next++;
      output[index]=await run(jobs[index]);
    }
  }));
  return output;
}
