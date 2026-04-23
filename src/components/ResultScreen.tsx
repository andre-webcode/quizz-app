import { RotateCcw, Trophy } from "lucide-react";
import { motion } from "framer-motion";

interface ResultScreenProps {
    score: number;
    total: number;
    onRestart: () => void;
}
export const ResultScreen = ({ score, total, onRestart }: ResultScreenProps) => {
    const percentage = Math.round((score / total) * 100);

    let message = "";
    if (percentage === 100) message = "Perfect Score!";
    else if (percentage >= 80) message = "Great job!";
    else if (percentage >= 50) message = "Good Effort!";
    else message = "Keep Praticing";


    return (
        <motion.div
            initial={{opacity:0, scale:0.95}}
            animate={{opacity:1, scale:1}}
            className="bg-white rounded-2xl shadow-sm borer border-slate-100 p-8 md:p-12 w-full max-w-md mx-auto text-center"
        >
           <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10 text-indigo-600" />
           </div>

           <h2 className="text-3xl font-bold text-slate-800 mb-2">{message}</h2>
           <p className="text-slate-500 mb-8">
                You scored <span className="font-semibold text-slate-800">{score}</span> out of <span className="font-semibold text-slate-800">{total}</span>
           </p>
           <div className="w-full bg-slate-50 rounded-xl p-6 mb-8">
            <div className="text-5xl font-black text-indigo-600 mb-2">{percentage}%</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Accuracy</div>

           </div>
           <button onClick={onRestart}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium py-4 px-6 rounded-xl
            transition-colors duration-200">
                <RotateCcw/>
            </button>
        </motion.div>

    )
}