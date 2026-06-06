import React from 'react'

 
const Infomation = () => {
  return (
    <div className="rounded-lg bg-primary-foreground p-2 flex flex-col ">
        <div className='flex gap-2 mt-2'>
        <h1 className=" font-bold">NAME :</h1>
        <p className="text-muted-foreground">
          SANJAY  
        </p>
        </div>
        <div className='flex gap-2 mt-2'>
        <h1 className=" font-bold">E-mail :</h1>
        <p className="text-muted-foreground">
          sanjayreena1004@gmail.com
        </p>
        </div>
        <div className='flex gap-2 mt-2'>
        <h1 className=" font-bold">DEPARTMENT :</h1>
        <p className="text-muted-foreground">
          ECE
        </p>
        </div>
        <div className='flex gap-2 mt-2'>
        <h1 className=" font-bold">MOBILE :</h1>
        <p className="text-muted-foreground">
          4758246525
        </p>
        </div>
        <div className='flex gap-2 mt-2'>
        <h1 className=" font-bold">EMPLOYEE :</h1>
        <p className="text-muted-foreground">
         ZOHO  
        </p>
        </div>
    </div>
  )
}

export default Infomation