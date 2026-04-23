import { BrainCircuit } from "lucide-react"

export const Header = () => {
    return(
        <header className="flex items-center justify-center gap-3 mb-12">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
                <BrainCircuit className="w-6 h-6 text-white"/>
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-slate-800">QuizMaster</h1>
        </header>
    )
}