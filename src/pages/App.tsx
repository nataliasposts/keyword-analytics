import { KeywordsTable } from "../components/KeywordsTable";
import { Header } from "../components/Header";

const App = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-8">
        <KeywordsTable />
      </main>
    </div>
  );
}

export default App;
