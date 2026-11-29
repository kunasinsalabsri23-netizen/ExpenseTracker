import './SummaryCard.css'
import { FaArrowUp } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";
import { FaEquals } from "react-icons/fa";

interface SummaryCardProps{
    title: string,
    amount: number,
    percentage: number,
    lastMonthAmount: number
}


export default function SummaryCard(summary: SummaryCardProps){
    const diffFromLastMonth = (summary.amount - summary.lastMonthAmount);
    return(
            <div className="summaryCard">
                <p className="summaryCardTitle">{summary.title}</p>
                <div className="summaryMidInfo">
                    <p className="amountNumber">฿{(summary.amount).toLocaleString("en-US")}</p>
                    <p className={summary.percentage > 0 ? 
                        "percentage positiveValue" : 
                        summary.percentage === 0 ? "percentage zeroValue" : 
                        "percentage negativeValue"}>
                        
                        {summary.percentage > 0 ? <FaArrowUp/> : summary.percentage === 0 ? <FaEquals/>:<FaArrowDown/>} 
                        {Math.abs(summary.percentage).toLocaleString("en-US", {style:"percent"})}</p>
                </div>
                <div className="summaryButtomInfo">
                    <p className={diffFromLastMonth > 0 ? "positiveValue" : diffFromLastMonth === 0 ? "zeroValue" : "negativeValue"}>{diffFromLastMonth > 0 ? `+฿${(Math.abs(diffFromLastMonth).toLocaleString("en-US"))}`:`-฿${Math.abs(diffFromLastMonth).toLocaleString("en-US")}`} <span>from last month</span></p>
                </div>
            </div>
    )
}