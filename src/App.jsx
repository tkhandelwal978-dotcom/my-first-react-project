import Card from './components/Card'


const App = () => {
  const jobs = [
  {
    id: 1,
    title: "Senior UI Developer",
    company: "Nike",
    rate: "$120/hr",
    logo: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo-1971-present.jpg", 
    position: "Senior UI Developer",
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Google",
    rate: "$150/hr",
    logo: "https://s.yimg.com/zb/imgv1/e76fa261-e45b-3514-872d-e8fa3a2473e5/t_500x300",
    position: "Senior Backend Engineer",
  },
  {
    id: 3,
    title: "Data Engineer",
    company: "Airbnb",
    rate: "$125-145/hr",
    logo: "https://tse3.mm.bing.net/th/id/OIP.pTitefr1q5YwwxPUU4NaJwHaHa?pid=Api&P=0&h=220",
    position: "Azure Data Engineer",
  },
  {
    id: 4,
    title: "Data Engineer",
    company: "Airbnb",
    rate: "$125-145/hr",
    logo: "https://tse3.mm.bing.net/th/id/OIP.pTitefr1q5YwwxPUU4NaJwHaHa?pid=Api&P=0&h=220",
    position: "Azure Data Engineer",
  },
  {
    id: 5,
    title: "Backend Engineer",
    company: "Google",
    rate: "$150/hr",
    logo: "https://s.yimg.com/zb/imgv1/e76fa261-e45b-3514-872d-e8fa3a2473e5/t_500x300",
    position: "Senior Backend Engineer",
  },
  {
    id: 6,
    title: "Senior UI Developer",
    company: "Nike",
    rate: "$120/hr",
    logo: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo-1971-present.jpg",
    position: "Senior UI Developer",
  },
]
  return (
    <div className="parent">
      {jobs.map((elem)=>{
        return <div key={elem.id}>
          <Card  logo={elem.logo} title={elem.title} rate={elem.rate} position = {elem.position} />
        </div>
      })}
    </div>
  )
}

export default App



