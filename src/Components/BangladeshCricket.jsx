

function BangladeshCricket({crickter}){
    const {name, age, hometown, salary} = crickter;
    return (
      <>
        <div className='bg-green-400 w-[300px] p-3 rounded-2xl my-5'>
          <h1 className='text-2xl font-bold'>Cricketer Name : {name}</h1>
          <p className='text-lg'>Age : {age}</p>
          <p className='text-lg'>HomeTown : {hometown} </p>
          <p className='text-lg'>Salary : {salary}</p>
        </div>
      </>
    )
}

export default BangladeshCricket;