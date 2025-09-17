import Header from './components/Header/Header';
import CoreConcepts from './components/CoreConcept/CoreConcepts';
import Examples from './components/Examples';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </>
  );
}
