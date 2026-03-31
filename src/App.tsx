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

              <div className='card'>
                  <h3>Clean your room, man!</h3>
                  <details>
                      <summary>Show More</summary>
                      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nemo quod quibusdam maiores, ipsum ea esse nihil necessitatibus. Delectus, molestiae inventore? Officia possimus magni tenetur fugit nesciunt consequatur excepturi iusto maxime.</p>
                  </details>
              </div>

              <div className='card'>
                  <h3>Solder other sensor to replace faulty one</h3>
                  <p>This is the card's content. Will be filled later.</p>
              </div>

          </div>
        </div>

        <div className='panel'>
          <div className='panel-header'>To Do</div>
          <div className='panel-content'>

          </div>
        </div>

        <div className='panel'>
          <div className='panel-header'>In Progress</div>
          <div className='panel-content'>

          </div>
        </div>

        <div className='panel'>
          <div className='panel-header'>In Review</div>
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