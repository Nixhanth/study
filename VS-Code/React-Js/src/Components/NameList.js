import React from 'react'

function NameList() {

    const names = ['Bruce','Clark','Diana']
    const nameList = names.map(namexes => <h2>{namexes}</h2>)
  return (
    <div>
      {
        // names.map(namexes => <h2>{namexes}</h2>)
        nameList
      }
    </div>
  )
}

export default NameList
