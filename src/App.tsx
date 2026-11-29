import SummaryCard from "./components/summaryCard/SummaryCard";
import './App.css';
function App() {

  return (
    <>
      <section id="topField">
        <div id="summaryCardContainer">
          <SummaryCard title = "Total Transactions" amount={20000} percentage={-0.1} LastMonthAmount={30000}/>
          <SummaryCard title = "Incomes" amount={20000} percentage={0} LastMonthAmount={16666}/>
          <SummaryCard title = "Expenses" amount={20000} percentage={-0.1} LastMonthAmount={20000}/>
        </div>
      </section>
    </>
  )
}

export default App
