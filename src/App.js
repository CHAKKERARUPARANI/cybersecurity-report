import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Operation Iron Talon</h1>
        <h2>A Fictional Cyberattack Report</h2>
      </header>

      {/* Executive Summary */}
      <section className="section">
        <h3>Executive Summary</h3>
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
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Event</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Feb 14, 2025</td>
              <td>Spearphishing emails with macro-enabled attachments sent to engineers.</td>
            </tr>
            <tr>
              <td>Feb 15, 2025</td>
              <td>Loader executed; initial credentials harvested; lateral movement into corporate network initiated.</td>
            </tr>
            <tr>
              <td>Feb 16, 2025</td>
              <td>Internal reconnaissance: mapping ICS subnet and historian systems.</td>
            </tr>
            <tr>
              <td>Feb 17, 2025</td>
              <td>Domain controller compromised; Kerberos tickets dumped; accounts escalated to admin level.</td>
            </tr>
            <tr>
              <td>Feb 18-19, 2025</td>
              <td>Lateral movement into ICS jump hosts; exfiltration of operational manuals and schematics initiated.</td>
            </tr>
            <tr>
              <td>Feb 20, 2025</td>
              <td>ICS process variables manipulated; minor voltage fluctuations detected.</td>
            </tr>
            <tr>
              <td>Feb 25, 2025</td>
              <td>Destructive payload staged on SCADA servers; blocked by automated safety interlocks.</td>
            </tr>
            <tr>
              <td>Mar 5, 2025</td>
              <td>Incident contained; forensic analysis initiated; malware fully eradicated.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Attack Phases Table */}
      <section className="section">
        <h3>Attack Phases & Observed Activity</h3>
        <table>
          <thead>
            <tr>
              <th>Phase</th>
              <th>Activity Summary</th>
              <th>Malware/Tool Used</th>
              <th>Observed Outcome / Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Initial Access</td>
              <td>Spearphishing emails sent to engineers</td>
              <td>Hawkeye Loader</td>
              <td>Macro executed; initial access to corporate network</td>
            </tr>
            <tr>
              <td>Execution</td>
              <td>Payload downloaded and executed</td>
              <td>TalonStrike Loader</td>
              <td>Remote command execution; persistence established</td>
            </tr>
            <tr>
              <td>Credential Harvesting</td>
              <td>Credentials dumped from memory</td>
              <td>SableKey</td>
              <td>Domain admin accounts obtained; lateral movement enabled</td>
            </tr>
            <tr>
              <td>Internal Reconnaissance</td>
              <td>Network scanning, ICS/OT topology mapping</td>
              <td>Internal scripts</td>
              <td>Potential targets identified; ICS endpoints enumerated</td>
            </tr>
            <tr>
              <td>Persistence</td>
              <td>Scheduled tasks, new accounts created</td>
              <td>TalonStrike</td>
              <td>Malware survives reboots; maintains network presence</td>
            </tr>
            <tr>
              <td>Lateral Movement</td>
              <td>Movement from IT to OT networks</td>
              <td>Remote admin tools</td>
              <td>Access to jump hosts and substation servers</td>
            </tr>
            <tr>
              <td>Manipulation of Control</td>
              <td>Changes to PLC processes and historian data</td>
              <td>TalonStrike</td>
              <td>Voltage fluctuations observed; temporary operational impact</td>
            </tr>
            <tr>
              <td>Exfiltration</td>
              <td>Transfer of operational manuals and schematics</td>
              <td>Encrypted C2 traffic</td>
              <td>Sensitive data exfiltrated without triggering alarms</td>
            </tr>
            <tr>
              <td>Defense Evasion</td>
              <td>Deletion of logs and temporary files</td>
              <td>TalonStrike</td>
              <td>Malware presence partially concealed from monitoring tools</td>
            </tr>
            <tr>
              <td>Attempted Disruption</td>
              <td>Staged destructive payload on SCADA servers</td>
              <td>BlackIce Wiper</td>
              <td>Blocked by automated safety interlocks; no permanent damage</td>
            </tr>
            <tr>
              <td>Containment & Recovery</td>
              <td>Incident response isolation and cleanup</td>
              <td>IR Toolset</td>
              <td>Malware eradicated; forensic data collected</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Indicators of Compromise */}
      <section className="section">
        <h3>Indicators of Compromise (IOCs)</h3>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Domain</td>
              <td>nriver-support.com, balticturbines.net, energyupdates.org, icssafety.net</td>
            </tr>
            <tr>
              <td>IP Address</td>
              <td>185.231.45.92, 92.45.118.201, 203.77.122.14, 198.51.100.45</td>
            </tr>
            <tr>
              <td>File Hash (SHA256)</td>
              <td>3a2f8f3f..., 98b6f0c4..., 7c1b2e3f..., 4b9d8f7c...</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>maintenance@northriver.com, support@balticturbines.net</td>
            </tr>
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

      {/* Post-Incident Analysis */}
      <section className="section">
        <h3>Post-Incident Analysis</h3>
        <p>
          Analysis revealed the attacker used timing, legitimate credentials, and encrypted channels
          to evade detection. Indicators suggest prior reconnaissance, including targeted social engineering
          and careful monitoring of internal maintenance schedules. 
        </p>
        <p>
          Recommendations include enhanced network segmentation, implementation of anomaly-based monitoring
          on OT systems, and continuous employee awareness campaigns to prevent similar phishing-based intrusions.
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
