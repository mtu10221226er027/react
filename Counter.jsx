import React from 'react'

function Counter() {
  return (
    <div>
      <p>count : {state.count}</p>
       <button onClick={() => dispatch({ type: 'increment' })}> + </button>
      <button onClick={() => dispatch({ type: 'decrement' })}> - </button>
    </div>
  )
}

export default Counter