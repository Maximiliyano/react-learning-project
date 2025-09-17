import CoreConcept from './CoreConcept';
import Section from '../Section';

import { CORE_CONCEPTS } from '../../data';

import './CoreConcept.css';

export default function CoreConcepts() {
  return (
    <Section id="core-concepts">
      <h2>Core Concepts</h2>
      <ul>
        {CORE_CONCEPTS.map((cc, key) => (
          <CoreConcept key={key} {...cc} />
        ))}
      </ul>
    </Section>
  );
}