import './layout.css'

function App() {
  return (
    <div id='genesis' style={{backgroundColor: "#878db0"}}>

      <div id='topbar'>
        <button style={{padding: "4px"}}>Add</button>
        <p style={{backgroundColor: "white", padding: "4px"}}>Guest</p>
      </div>

      <div id='body'>

        <div className='panel'>
          <div className='panel-header'>Backlog</div>
          <div className='panel-content'>
            {/* cards go here */}
          </div>
        </div>

        <div className='panel'>
          <div className='panel-header'>In Progress</div>
          <div className='panel-content'>
          </div>
        </div>

        <div className='panel'>
          <div className='panel-header'>Done</div>
          <div className='panel-content'>
          </div>
        </div>

      </div>

      
    </div>


  )
}

export default App