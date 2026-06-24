import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, Play, RefreshCw, CheckCircle2, AlertTriangle, ShieldCheck, Server, HelpCircle, Activity } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'cmd';
}

export const ItPlayground: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terminal' | 'troubleshooter'>('terminal');
  const [selectedCmd, setSelectedCmd] = useState<string>('ping');
  const [terminalLogs, setTerminalLogs] = useState<LogLine[]>([
    { text: "Roland OS v1.0.0 (Secure Terminal Cloud Shell)", type: "info" },
    { text: "Type or select a diagnostic command below to run.", type: "info" },
    { text: "System connection established: LOCALHOST (127.0.0.1) -> CLIENT_SECURE_GATEWAY", type: "success" }
  ]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Troubleshooting Wizard States
  const [wizardStep, setWizardStep] = useState<number>(0);
  const [wizardIssue, setWizardIssue] = useState<string | null>(null);
  const [wizardResolutionLog, setWizardResolutionLog] = useState<string[]>([]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  const runCommand = async (cmdType: string) => {
    if (isRunning) return;
    setIsRunning(true);

    const newLogs: LogLine[] = [...terminalLogs];

    if (cmdType === 'ping') {
      newLogs.push({ text: "$ ping -c 4 rolandchitagu.me", type: "cmd" });
      setTerminalLogs([...newLogs]);
      await sleep(600);

      newLogs.push({ text: "PING rolandchitagu.me (104.21.34.82) 56(84) bytes of data.", type: "info" });
      setTerminalLogs([...newLogs]);
      await sleep(500);

      newLogs.push({ text: "64 bytes from 104.21.34.82: icmp_seq=1 ttl=56 time=12.4 ms", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(400);

      newLogs.push({ text: "64 bytes from 104.21.34.82: icmp_seq=2 ttl=56 time=11.9 ms", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(400);

      newLogs.push({ text: "64 bytes from 104.21.34.82: icmp_seq=3 ttl=56 time=12.1 ms", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(300);

      newLogs.push({ text: "--- rolandchitagu.me ping statistics ---", type: "info" });
      newLogs.push({ text: "3 packets transmitted, 3 received, 0% packet loss, time 2004ms", type: "success" });
      newLogs.push({ text: "STATUS: Excellent signal strength. Roland's server is highly responsive!", type: "success" });
      setTerminalLogs([...newLogs]);
    } else if (cmdType === 'ai_test') {
      newLogs.push({ text: "$ python detect.py --headline 'AI breaks quantum decryption limit'", type: "cmd" });
      setTerminalLogs([...newLogs]);
      await sleep(700);

      newLogs.push({ text: "Initializing CS50 AI Classification pipeline...", type: "info" });
      setTerminalLogs([...newLogs]);
      await sleep(600);

      newLogs.push({ text: "[NLP] Cleaning, tokenizing, and filtering English stop-words: DONE", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(400);

      newLogs.push({ text: "[MODEL] Applying Naive Bayes probability vectors: CONVERGED", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(450);

      newLogs.push({ text: "[CONFIDENCE] Calculating semantic weight distribution...", type: "info" });
      setTerminalLogs([...newLogs]);
      await sleep(500);

      newLogs.push({ text: "[ANALYSIS] Detected high density of emotional hyperbole (weight: 0.85)", type: "warning" });
      setTerminalLogs([...newLogs]);
      await sleep(300);

      newLogs.push({ text: "🤖 PREDICTION: [FAKE NEWS] with 93.4% model confidence score.", type: "success" });
      setTerminalLogs([...newLogs]);
    } else if (cmdType === 'sysinfo') {
      newLogs.push({ text: "$ systemctl status roland-it-specialist", type: "cmd" });
      setTerminalLogs([...newLogs]);
      await sleep(600);

      newLogs.push({ text: "● roland-it-specialist.service - Roland's IT Passion Engine", type: "info" });
      newLogs.push({ text: "   Loaded: loaded (/etc/systemd/system/roland-it-specialist; enabled; vendor preset: enabled)", type: "info" });
      newLogs.push({ text: "   Active: active (running) since Wed 2024-01-01; 2 years ago", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(500);

      newLogs.push({ text: "   Core Process Check:", type: "info" });
      newLogs.push({ text: "     ├─ CPU Capacity: 100% focused on resolving technical incidents", type: "success" });
      newLogs.push({ text: "     ├─ Main Memory: 16GB RAM loading Web Technologies, Security Rules & Networking Standards", type: "success" });
      newLogs.push({ text: "     ├─ Database: Active connections on port 5432 (PostgreSQL Schema is stable)", type: "success" });
      newLogs.push({ text: "     └─ Motivation Level: 99.9% (Continuous professional self-learning)", type: "success" });
      setTerminalLogs([...newLogs]);
      await sleep(400);

      newLogs.push({ text: "Job status: Active. Listening for innovative opportunities and collaborative teams.", type: "success" });
      setTerminalLogs([...newLogs]);
    } else if (cmdType === 'clear') {
      setTerminalLogs([
        { text: "Roland OS v1.0.0 (Secure Terminal Cloud Shell)", type: "info" },
        { text: "Console cleared successfully.", type: "info" }
      ]);
    }

    setIsRunning(false);
  };

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  // Troubleshooting Wizard Flow
  const startWizard = (issue: string) => {
    setWizardIssue(issue);
    setWizardStep(1);
    if (issue === 'wifi') {
      setWizardResolutionLog(["Issue detected: Device connects to router, but displays 'No Internet Access'."]);
    } else if (issue === 'server') {
      setWizardResolutionLog(["Issue detected: Local database server (PostgreSQL) unreachable by web apps."]);
    } else {
      setWizardResolutionLog(["Issue detected: Web application container fails to launch under high-traffic scaling."]);
    }
  };

  const handleWizardAnswer = (answer: boolean) => {
    const updatedLogs = [...wizardResolutionLog];
    if (wizardIssue === 'wifi') {
      if (wizardStep === 1) {
        if (answer) {
          updatedLogs.push("User confirmed: DNS ping succeeds. The link is physically connected and router routing is alive.");
          updatedLogs.push("Test 2: Can we resolve external domain names like google.com?");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(2);
        } else {
          updatedLogs.push("User reported: DNS ping fails. The connection to the ISP gateway is down.");
          updatedLogs.push("Solution: Check the physical WAN cord on the modem, or check client network interface card DHCP configuration. If IP is 169.254.x.x, reset the local DHCP router pool!");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4); // End/Solution
        }
      } else if (wizardStep === 2) {
        if (answer) {
          updatedLogs.push("User confirmed: External domains resolve correctly.");
          updatedLogs.push("Audit: Slow speeds may be due to signal congestion or channel overlaps on the 2.4GHz frequency band.");
          updatedLogs.push("Solution: Switch to the 5GHz Wi-Fi band, adjust AP transmission power, or shift to non-overlapping channels (1, 6, or 11 on 2.4GHz).");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        } else {
          updatedLogs.push("User reported: Cannot resolve google.com, but direct IP ping succeeds.");
          updatedLogs.push("Audit: This points directly to a DNS configuration error on the local client adapter.");
          updatedLogs.push("Solution: Configure the DNS server settings manually. Change the primary DNS to Google's Public DNS (8.8.8.8) or Cloudflare's Public DNS (1.1.1.1).");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        }
      }
    } else if (wizardIssue === 'server') {
      if (wizardStep === 1) {
        if (answer) {
          updatedLogs.push("User confirmed: PostgreSQL process is active on the server.");
          updatedLogs.push("Test 2: Is the database server listening on port 5432 for external incoming IP addresses?");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(2);
        } else {
          updatedLogs.push("User reported: PostgreSQL service daemon is dead on the server.");
          updatedLogs.push("Solution: Run 'sudo systemctl start postgresql' and check error logs in /var/log/postgresql/ to identify permission failures.");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        }
      } else if (wizardStep === 2) {
        if (answer) {
          updatedLogs.push("User confirmed: Database is configured to listen on '*' (all interfaces).");
          updatedLogs.push("Audit: This indicates an active OS firewall rule or physical gateway router blocking incoming traffic on Port 5432.");
          updatedLogs.push("Solution: Adjust database security group policies. Add a rule to allow inbound port 5432 from your application server's static IP.");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        } else {
          updatedLogs.push("User reported: Server listens only on localhost (127.0.0.1).");
          updatedLogs.push("Audit: External applications are blocked from communicating with the loopback adapter.");
          updatedLogs.push("Solution: Edit postgresql.conf to set 'listen_addresses = '*'', and update pg_hba.conf to authorize your web server's subnet block.");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        }
      }
    } else if (wizardIssue === 'cloud_deploy') {
      if (wizardStep === 1) {
        if (answer) {
          updatedLogs.push("User confirmed: Container memory and CPU reservation limits are configured.");
          updatedLogs.push("Test 2: Is the server's autoscaling listener group bound to a valid health check endpoint?");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(2);
        } else {
          updatedLogs.push("User reported: Container resource limits are unset (0 limits).");
          updatedLogs.push("Solution: Define CPU/Memory limits inside your Task/Pod specification to prevent out-of-memory (OOM) kernel terminations during load spikes.");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4); // End/Solution
        }
      } else if (wizardStep === 2) {
        if (answer) {
          updatedLogs.push("User confirmed: Health checks are returning 200 OK status codes.");
          updatedLogs.push("Audit: Under high traffic, server failures are likely due to regional bandwidth exhaustion.");
          updatedLogs.push("Solution: Set up a Content Delivery Network (CDN) to cache static assets and set up a Geo-routing DNS policy to share workloads across multiple Cloud regions.");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        } else {
          updatedLogs.push("User reported: Health checks are timing out or returning 502/503 errors.");
          updatedLogs.push("Audit: Web servers are crashing because the application code block has unhandled process exceptions.");
          updatedLogs.push("Solution: Implement a robust process manager, configure database connection pooling, and verify node health probes allow up to 15 seconds of startup grace period.");
          setWizardResolutionLog(updatedLogs);
          setWizardStep(4);
        }
      }
    }
  };

  const resetWizard = () => {
    setWizardStep(0);
    setWizardIssue(null);
    setWizardResolutionLog([]);
  };

  return (
    <div id="it-playground" className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden glass-panel shadow-2xl">
      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <TerminalIcon className="text-blue-400" size={18} />
          </div>
          <div>
            <h3 className="text-md font-semibold text-white tracking-tight">IT Specialist Command Console</h3>
            <p className="text-xs text-slate-300 font-mono opacity-80">roland@chitagu-it:~$ interactive-sandbox</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center space-x-1 p-1 bg-black/40 rounded-lg border border-white/10">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`px-3 py-1.5 text-xs font-mono rounded-md transition-all duration-200 ${
              activeTab === 'terminal'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Diagnostics Terminal
          </button>
          <button
            onClick={() => setActiveTab('troubleshooter')}
            className={`px-3 py-1.5 text-xs font-mono rounded-md transition-all duration-200 ${
              activeTab === 'troubleshooter'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Troubleshooting Wizard
          </button>
        </div>
      </div>

      {/* Widget Body */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'terminal' ? (
            <motion.div
              key="terminal-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Terminal Screen */}
              <div className="bg-black/45 rounded-xl border border-white/10 p-4 font-mono text-xs md:text-sm h-64 overflow-y-auto shadow-inner custom-scrollbar relative">
                {/* Floating active state badge */}
                <div className="absolute top-3 right-3 flex items-center space-x-1.5 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/20 text-[10px] text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  <span>ONLINE</span>
                </div>

                <div className="space-y-1.5 pt-4">
                  {terminalLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className={`break-words ${
                        log.type === 'cmd'
                          ? 'text-blue-400 font-medium'
                          : log.type === 'success'
                          ? 'text-emerald-400'
                          : log.type === 'warning'
                          ? 'text-amber-400'
                          : log.type === 'error'
                          ? 'text-rose-400'
                          : 'text-slate-300'
                      }`}
                    >
                      {log.text}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>
              </div>

              {/* Terminal Quick Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-slate-300 uppercase tracking-wider">Select Command:</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => { setSelectedCmd('ping'); runCommand('ping'); }}
                    disabled={isRunning}
                    className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
                      selectedCmd === 'ping'
                        ? 'bg-blue-950/60 border-blue-500/30 text-blue-300'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                    } disabled:opacity-50`}
                  >
                    ping roland-server
                  </button>
                  <button
                    onClick={() => { setSelectedCmd('ai_test'); runCommand('ai_test'); }}
                    disabled={isRunning}
                    className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
                      selectedCmd === 'ai_test'
                        ? 'bg-blue-950/60 border-blue-500/30 text-blue-300'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                    } disabled:opacity-50`}
                  >
                    python ai-prediction
                  </button>
                  <button
                    onClick={() => { setSelectedCmd('sysinfo'); runCommand('sysinfo'); }}
                    disabled={isRunning}
                    className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
                      selectedCmd === 'sysinfo'
                        ? 'bg-blue-950/60 border-blue-500/30 text-blue-300'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                    } disabled:opacity-50`}
                  >
                    systemctl state
                  </button>
                  <button
                    onClick={() => runCommand('clear')}
                    disabled={isRunning}
                    className="px-3 py-1.5 text-xs font-mono rounded border border-white/10 bg-white/5 text-rose-400 hover:bg-rose-950/20 transition-all ml-auto"
                  >
                    clear
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-slate-500 text-xs font-mono">
                <Activity size={12} className="animate-pulse text-blue-400" />
                <span>Simulated shell provides direct client feedback of Roland's responsive IT architecture.</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="troubleshooter-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {wizardStep === 0 ? (
                <div className="space-y-4 text-center py-6">
                  <div className="max-w-md mx-auto space-y-2">
                    <h4 className="text-white font-semibold">Simulate Real-World IT Support Incidents</h4>
                    <p className="text-slate-300 text-xs font-light">
                      Roland specializes in rapid diagnosis and resolution of computer issues. Select an incident case to test his diagnostic tree:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-3xl mx-auto pt-2">
                    <button
                      onClick={() => startWizard('wifi')}
                      className="p-4 glass-panel glass-panel-hover rounded-xl text-left transition-all group cursor-pointer"
                    >
                      <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg w-fit mb-3 group-hover:bg-blue-500/20">
                        <Activity size={18} />
                      </div>
                      <h5 className="text-sm font-semibold text-white mb-1">Unstable Local Wi-Fi</h5>
                      <p className="text-xs text-slate-300 opacity-80">Device has router link, but shows 'No Internet Connection'.</p>
                    </button>

                    <button
                      onClick={() => startWizard('server')}
                      className="p-4 glass-panel glass-panel-hover rounded-xl text-left transition-all group cursor-pointer"
                    >
                      <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg w-fit mb-3 group-hover:bg-purple-500/20">
                        <Server size={18} />
                      </div>
                      <h5 className="text-sm font-semibold text-white mb-1">Database Port Lockout</h5>
                      <p className="text-xs text-slate-300 opacity-80">Web server fails to connect to database server on Port 5432.</p>
                    </button>

                    <button
                      onClick={() => startWizard('cloud_deploy')}
                      className="p-4 glass-panel glass-panel-hover rounded-xl text-left transition-all group cursor-pointer"
                    >
                      <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit mb-3 group-hover:bg-emerald-500/20">
                        <Server size={18} />
                      </div>
                      <h5 className="text-sm font-semibold text-white mb-1">Cloud Deployment Fault</h5>
                      <p className="text-xs text-slate-300 opacity-80">Web container crashes when scale threshold triggers on AWS node.</p>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Wizard Header */}
                  <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/10">
                    <span className="text-xs font-mono text-blue-400 font-semibold uppercase tracking-wider">
                      Incident Case: {wizardIssue === 'wifi' ? 'Wi-Fi Diagnosis' : wizardIssue === 'server' ? 'PostgreSQL Connection Fault' : 'Cloud Container Deployment'}
                    </span>
                    <button
                      onClick={resetWizard}
                      className="text-xs font-mono text-slate-300 hover:text-white px-2 py-1 rounded bg-black/40 border border-white/10 transition"
                    >
                      Reset Wizard
                    </button>
                  </div>

                  {/* Log stream */}
                  <div className="bg-black/45 rounded-xl border border-white/10 p-4 font-mono text-xs md:text-sm min-h-40 space-y-2 max-h-56 overflow-y-auto">
                    {wizardResolutionLog.map((logLine, index) => {
                      const isResult = logLine.startsWith("Solution:") || logLine.startsWith("Audit:");
                      return (
                        <div
                          key={index}
                          className={`${
                            isResult
                              ? 'text-amber-300 bg-amber-950/20 p-2.5 rounded border border-amber-500/15'
                              : logLine.startsWith("User reported:")
                              ? 'text-rose-400'
                              : logLine.startsWith("User confirmed:")
                              ? 'text-emerald-400'
                              : 'text-slate-300'
                          }`}
                        >
                          {logLine}
                        </div>
                      );
                    })}
                  </div>

                  {/* Decision question */}
                  {wizardStep !== 4 && (
                    <motion.div
                      initial={{ scale: 0.98, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="glass-panel p-5 rounded-xl space-y-4 text-center"
                    >
                      <h5 className="text-sm font-semibold text-white">
                        {wizardIssue === 'wifi' && wizardStep === 1 && "Perform DNS Ping test: Can your device successfully ping 8.8.8.8?"}
                        {wizardIssue === 'wifi' && wizardStep === 2 && "Perform Domain Name Lookup: Can you resolve web domain addresses successfully?"}

                        {wizardIssue === 'server' && wizardStep === 1 && "Verify local database daemon: Is the database service actively running on the host system?"}
                        {wizardIssue === 'server' && wizardStep === 2 && "Check adapter binding: Is postgresql.conf configured to bind on all interfaces (listen_addresses = '*')?"}

                        {wizardIssue === 'cloud_deploy' && wizardStep === 1 && "Inspect resources: Are container memory allocation limits explicitly configured on Cloud nodes?"}
                        {wizardIssue === 'cloud_deploy' && wizardStep === 2 && "Check endpoint tracking: Is the autoscaling group bound to a responsive health check path (e.g. /api/health)?"}
                      </h5>

                      <div className="flex items-center justify-center space-x-3">
                        <button
                          onClick={() => handleWizardAnswer(true)}
                          className="px-5 py-2 text-xs font-mono font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow transition-all duration-150 cursor-pointer"
                        >
                          YES / SUCCESS
                        </button>
                        <button
                          onClick={() => handleWizardAnswer(false)}
                          className="px-5 py-2 text-xs font-mono font-medium rounded-lg bg-rose-600 hover:bg-rose-500 text-white shadow transition-all duration-150 cursor-pointer"
                        >
                          NO / FAILED
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {wizardStep === 4 && (
                    <div className="text-center bg-white/5 p-4 rounded-xl border border-white/10 space-y-3 animate-fade-in">
                      <p className="text-xs text-slate-300">
                        🎉 Resolution concluded! Roland's systematic fault isolation pinpointed the root cause and applied enterprise remediation.
                      </p>
                      <button
                        onClick={resetWizard}
                        className="px-4 py-2 text-xs font-mono font-medium text-blue-400 bg-blue-950/30 border border-blue-500/20 rounded-lg hover:bg-blue-950/60 transition-all cursor-pointer"
                      >
                        Troubleshoot Another Issue
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
