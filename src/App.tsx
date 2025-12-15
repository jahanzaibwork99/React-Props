import PortfolioCard from "@/components/cardreuse";

const App = () => {
  return (
    <div className="flex justify-center gap-3">
      
      <PortfolioCard
        user="Ayliz"
        dev="Web Developer"
        image="https://i.pravatar.cc/150?img=1"
        description="Passionate web developer who loves building modern and responsive websites."
        skill1="HTML"
        skill2="CSS"
        skill3="JavaScript"
        skill4="React"
        skill5="Bootstrap"
      />

      <PortfolioCard
        user="Jahanzaib"
        dev="Software Developer"
        image="https://i.pravatar.cc/150?img=2"
        description="Software developer focused on React, frontend architecture, and clean UI design."
        skill1="HTML"
        skill2="CSS"
        skill3="JavaScript"
        skill4="React.js"
        skill5="Tailwind CSS"
        skill6="ShadCN UI"
      />

      <PortfolioCard
        user="Junaid"
        dev="Army Officer"
        image="https://i.pravatar.cc/150?img=3"
        description="Dedicated army officer serving the nation with discipline and leadership."
        skill1="Leadership"
        skill2="Strategy"
        skill3="Team Management"
        skill4="Defense Planning"
      />

      <PortfolioCard
        user="Naveed"
        dev="Politician"
        image="https://i.pravatar.cc/150?img=4"
        description="Public servant working for social development and community welfare."
        skill1="Public Speaking"
        skill2="Policy Making"
        skill3="Leadership"
        skill4="Community Service"
      />

      <PortfolioCard
        user="Salaar"
        dev="Field Marshal"
        image="https://i.pravatar.cc/150?img=5"
        description="Strategic military leader with exceptional command and operational expertise."
        skill1="Military Strategy"
        skill2="Command & Control"
        skill3="Tactical Planning"
        skill4="Crisis Management"
      />

    </div>
  );
};

export default App;
