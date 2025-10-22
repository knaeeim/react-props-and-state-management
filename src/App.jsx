import './App.css'
import BangladeshCricket from './Components/BangladeshCricket'
import ScoreCard from './Components/ScoreCard'

function App() {

  const bangladeshTeamsPlayers = [
    {
      name: "Lord Jaker Ali",
      age: 32,
      hometown: "Moulobibazar",
      salary: 1000000,
    },
    {
      name: "Lord Shanto",
      age: 33,
      hometown: "Rajshahi",
      salary: 1000000,
    },
    {
      name: "Lord ShakebalHassan",
      age: 38,
      hometown: "Magura",
      salary: 1000000,
    },
    {
      name: "Bhat Shamim",
      age: 28,
      hometown: "Chittagong",
      salary: 1000000,
    },
    {
      name: "Body Rabbi",
      age: 20,
      hometown: "Chittagong",
      salary: 1000000,
    },
    {
      name: "Press conference Iqbal",
      age: 20,
      hometown: "Chittagong",
      salary: 1000000,
    },
    {
      name: "Mofiz Shoriful",
      age: 20,
      hometown: "Panchagarh",
      salary: 1000000,
    },
  ]

  return (
    <div>
      <div className='grid grid-cols-3 p-10'>
        {
          bangladeshTeamsPlayers.map((crickter, index) => {
            return <BangladeshCricket key={index} crickter={crickter}></BangladeshCricket>
          })
        }
      </div>
      <ScoreCard></ScoreCard>
    </div>
  )
}

export default App
