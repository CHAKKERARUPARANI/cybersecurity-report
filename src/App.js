import React from 'react';
import './App.css';

// Import images (place them in src/images/)
import networkDiagram from './Images/undraw_connected-world_anke.png';
import threatActor from './Images/undraw_firewall_cfej.png';
import attackVector from './Images/undraw_hacker-mind_j91b.png';

function App() {
  const attackPhases = [
    {phase: 'Initial Access', activity: 'Spearphishing emails sent to engineers', tool: 'Hawkeye Loader', impact: 'Macro executed; initial access to corporate network', severity: 'High'},
    {phase: 'Execution', activity: 'Payload downloaded and executed', tool: 'TalonStrike Loader', impact: 'Remote command execution; persistence established', severity: 'High'},
    {phase: 'Credential Harvesting', activity: 'Credentials dumped from memory', tool: 'SableKey', impact: 'Domain admin accounts obtained; lateral movement enabled', severity: 'High'},
    {phase: 'Internal Reconnaissance', activity: 'Network scanning, ICS/OT topology mapping', tool: 'Internal scripts', impact: 'Potential targets identified; ICS endpoints enumerated', severity: 'Medium'},
    {phase: 'Persistence', activity: 'Scheduled tasks, new accounts created', tool: 'TalonStrike', impact: 'Malware survives reboots; maintains network presence', severity: 'Medium'},
    {phase: 'Lateral Movement', activity: 'Movement from IT to OT networks', tool: 'Remote admin tools', impact: 'Access to jump hosts and substation servers', severity: 'High'},
    {phase: 'Manipulation of Control', activity: 'Changes to PLC processes and historian data', tool: 'TalonStrike', impact: 'Voltage fluctuations observed; temporary operational impact', severity: 'Critical'},
    {phase: 'Exfiltration', activity: 'Transfer of operational manuals and schematics', tool: 'Encrypted C2 traffic', impact: 'Sensitive data exfiltrated without triggering alarms', severity: 'High'},
    {phase: 'Defense Evasion', activity: 'Deletion of logs and temporary files', tool: 'TalonStrike', impact: 'Malware presence partially concealed from monitoring tools', severity: 'Medium'},
    {phase: 'Attempted Disruption', activity: 'Staged destructive payload on SCADA servers', tool: 'BlackIce Wiper', impact: 'Blocked by automated safety interlocks; no permanent damage', severity: 'Critical'},
    {phase: 'Containment & Recovery', activity: 'Incident response isolation and cleanup', tool: 'IR Toolset', impact: 'Malware eradicated; forensic data collected', severity: 'Low'}
  ];

  return (
    <div className="App">
      <header className="header">
        <h1>Operation Iron Talon</h1>
        <h2>A Fictional Cyberattack Report</h2>
      </header>

      {/* Executive Summary */}
      <section className="section">
        <h3>Executive Summary</h3>
        <img src={networkDiagram} alt="Network Diagram" className="section-image" />
        <p>
          Between February 14, 2025 and March 5, 2025, NorthRiver Energy Corporation
          experienced a coordinated cyberattack, dubbed <strong>Operation Iron Talon</strong>.
          Attackers gained access via spearphishing, deployed custom loaders, and moved laterally into ICS,
          causing temporary disruptions at substations and corporate IT systems.
        </p>
        <p>
          The attackers demonstrated advanced operational security, hiding their activity and using encrypted
          communications for exfiltration. Post-incident analysis indicated that the campaign was carefully planned
          to coincide with maintenance windows, maximizing potential impact.
        </p>
      </section>

      {/* Threat Actor Profile */}
      <section className="section">
        <h3>Threat Actor Profile</h3>
        <img src={threatActor} alt="Threat Actor" className="section-image" />
        <p>
          The threat actor is suspected state-aligned, active since 2017, targeting critical energy infrastructure.
          Tools observed include Hawkeye Loader, TalonStrike, and SableKey for credential harvesting. 
          The actor exhibits a high degree of operational sophistication, with careful timing, stealthy lateral movement,
          and advanced persistence mechanisms.
        </p>
        <p>
          Attackers demonstrated knowledge of ICS processes, exploiting both corporate IT and OT networks.
          Reconnaissance appeared targeted; social engineering emails referenced actual maintenance schedules.
        </p>
      </section>

      {/* Attack Timeline */}
      <section className="section">
        <h3>Attack Timeline</h3>
        <img src={attackVector} alt="Attack Vector" className="section-image" />
        <table className="timeline-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Event</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Feb 14, 2025</td><td>Spearphishing emails with macro-enabled attachments sent to engineers.</td></tr>
            <tr><td>Feb 15, 2025</td><td>Loader executed; initial credentials harvested; lateral movement into corporate network initiated.</td></tr>
            <tr><td>Feb 16, 2025</td><td>Internal reconnaissance: mapping ICS subnet and historian systems.</td></tr>
            <tr><td>Feb 17, 2025</td><td>Domain controller compromised; Kerberos tickets dumped; accounts escalated to admin level.</td></tr>
            <tr><td>Feb 18-19, 2025</td><td>Lateral movement into ICS jump hosts; exfiltration of operational manuals and schematics initiated.</td></tr>
            <tr><td>Feb 20, 2025</td><td>ICS process variables manipulated; minor voltage fluctuations detected.</td></tr>
            <tr><td>Feb 25, 2025</td><td>Destructive payload staged on SCADA servers; blocked by automated safety interlocks.</td></tr>
            <tr><td>Mar 5, 2025</td><td>Incident contained; forensic analysis initiated; malware fully eradicated.</td></tr>
          </tbody>
        </table>
      </section>

      {/* Attack Phases Table */}
      <section className="section">
        <h3>Attack Phases & Observed Activity</h3>
        <table className="phase-table">
          <thead>
            <tr>
              <th>Phase</th>
              <th>Activity Summary</th>
              <th>Tool Used</th>
              <th>Observed Outcome / Impact</th>
              <th>Severity</th>
            </tr>
          </thead>
          <tbody>
            {attackPhases.map((item, index) => (
              <tr key={index} className="phase-row">
                <td>{item.phase}</td>
                <td>{item.activity}</td>
                <td>{item.tool}</td>
                <td>{item.impact}</td>
                <td>
                  <span className={`badge ${item.severity.toLowerCase()}`}>{item.severity}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Indicators of Compromise */}
      <section className="section">
        <h3>Indicators of Compromise (IOCs)</h3>
        <table className="ioc-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Domain</td><td>nriver-support.com, balticturbines.net, energyupdates.org, icssafety.net</td></tr>
            <tr><td>IP Address</td><td>185.231.45.92, 92.45.118.201, 203.77.122.14, 198.51.100.45</td></tr>
            <tr><td>File Hash (SHA256)</td><td>3a2f8f3f..., 98b6f0c4..., 7c1b2e3f..., 4b9d8f7c...</td></tr>
            <tr><td>Email</td><td>maintenance@northriver.com, support@balticturbines.net</td></tr>
          </tbody>
        </table>
      </section>

      {/* Impact Assessment */}
      <section className="section">
        <h3>Impact Assessment</h3>
        <p>
          Temporary disruption of SCADA monitoring and substation voltage regulation occurred,
          resulting in estimated operational losses of $14.8M. Public confidence was affected,
          triggering internal audits and regulatory notifications.
        </p>
        <p>
          Critical OT systems remained largely protected due to automated interlocks and monitoring.
          No permanent physical damage was recorded, but recovery required extensive forensic analysis
          and credential rotation across IT and OT environments.
        </p>
      </section>

      {/* Recommendations */}
      <section className="section">
        <h3>Recommendations</h3>
        <ul>
          <li>Enforce multi-factor authentication for all users</li>
          <li>Segment ICS and corporate networks strictly</li>
          <li>Deploy endpoint monitoring for process anomalies</li>
          <li>Staff phishing awareness training</li>
          <li>Audit and rotate privileged credentials regularly</li>
          <li>Maintain offline backups of critical ICS systems</li>
          <li>Conduct red team exercises simulating ICS intrusions</li>
          <li>Implement real-time logging and alerting of ICS parameter deviations</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Prepared by Threat Response & Intelligence Unit</p>
        <p>&copy; 2025 NorthRiver Energy Corporation</p>
      </footer>
    </div>
  );
}

export default App;
