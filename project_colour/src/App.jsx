


function App() {
 const [color,setColor]=useState(0);

  return (
    <>
     <div className="w-full h-screen duration-200"
      style={{backgroundColor: color}}>
        <div className="fixed flex flex-wrap justify-centre bottom-12 inset-x-0 px-2">test

        </div>

     </div>
    </>
  )
}

export default App
