import TodayCard from "@/components/dashboard/TodayCard";
import StreakCard from "@/components/dashboard/StreakCard";
import HistoryCard from "@/components/dashboard/HistoryCard";
import WeeklyCard from "@/components/dashboard/WeeklyCard";
import StatisticsCard from "@/components/dashboard/StatisticsCard";
import SettingsCard from "@/components/settings/SettingsCard";


export default function HomePage() {

  return (

    <main className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-4xl p-6 space-y-6">


        <header className="space-y-2">

          <h1 className="text-3xl font-bold tracking-tight">
            🧠 PopLab
          </h1>


          <p className="text-slate-600">
            Daily Popping Training System
          </p>

        </header>





        <section>

          <TodayCard />

        </section>





        <section className="grid gap-6 md:grid-cols-2">


          <StreakCard />

          <WeeklyCard />


        </section>





        <section>

          <StatisticsCard />

        </section>





        <section>

          <HistoryCard />

        </section>





        <section>

          <SettingsCard />

        </section>




      </div>

    </main>

  );

}