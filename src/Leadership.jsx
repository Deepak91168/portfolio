import React from 'react';
import { leadershipRoles } from './leadership.js';

export default function Leadership() {
  return <section className="section leadership-section" id="beyond" aria-labelledby="leadership-title">
    <div className="section-heading"><h2 id="leadership-title">Leadership & involvement</h2></div>
    <div className="leadership-summary">{leadershipRoles.map(role => <article className="leadership-role" key={role.id}>
      <h3>{role.title}</h3><p className="leadership-role-org">{role.organization}</p><p className="leadership-role-description">{role.contribution}</p>
    </article>)}</div>
  </section>;
}
