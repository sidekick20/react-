


function App() {
  return <div>
    <CardWrapper>
      <div>
        hi there
      </div>
    </CardWrapper>
    <CardWrapper>
      <div>toke20</div>
    </CardWrapper>
  </div>
}
 

function CardWrapper({children}){
    return <div style = {{border: "2px solid black", padding:20 }}>
      {children}
      </div>
}




export default App
