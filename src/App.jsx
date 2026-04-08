import Profile from './components/Profile/Profile'
import Stats from "./components/Stats/Stats"
import Friends from './components/Friends/Friends'
import Transactions from './components/Transactions/Transactions'
import './App.css'

// data
import user from "./data/profile.json"
import stats from "./data/stats.json"
import friends from "./data/friends.json"
import transactions from './data/transaction.json'

function App() {


  return (
    <>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
      <Stats
        stats={stats}
        // title="hello"
      />
      <Friends friends={friends} />
      <Transactions transactions={transactions } />
    </>
  );
}

export default App
