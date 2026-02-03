import React, { useEffect, useState, useRef } from 'react';
import { logger } from '../services/logger';
import { LogEntry } from '../types';
import { Terminal, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const Logger: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial logs
    setLogs([...logger.getHistory()]);
    
    // Subscribe
    const unsubscribe = logger.subscribe((entry) => {
      setLogs((prev) => [...prev, entry]);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'success': return <CheckCircle2 size={16} className="text-green-500" />;
      case 'error': return <AlertCircle size={16} className="text-red-500" />;
      case 'request': return <Terminal size={16} className="text-blue-500" />;
      default: return <Info size={16} className="text-slate-500" />;
    }
  };

  const getTime = (date: Date) => {
    const timeStr = date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const ms = date.getMilliseconds().toString().padStart(3, '0');
    return `${timeStr}.${ms}`;
  };

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-700 shadow-xl flex flex-col h-[600px] overflow-hidden">
      <div className="bg-slate-800 p-3 border-b border-slate-700 flex justify-between items-center">
        <h3 className="font-mono text-sm font-semibold text-slate-300 flex items-center gap-2">
          <Terminal size={16} />
          System Logs
        </h3>
        <span className="text-xs text-slate-500">{logs.length} events</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs">
        {logs.length === 0 && (
          <div className="text-slate-600 text-center mt-10 italic">No logs yet. Place an order to see activity.</div>
        )}
        
        {logs.map((log) => (
          <div key={log.id} className="group">
            <div className="flex items-start gap-2">
              <span className="text-slate-600 shrink-0 mt-0.5">{getTime(log.timestamp)}</span>
              <span className="mt-0.5">{getIcon(log.type)}</span>
              <div className="flex-1 break-all">
                <span className={`font-semibold ${
                  log.type === 'error' ? 'text-red-400' : 
                  log.type === 'success' ? 'text-green-400' : 
                  'text-slate-300'
                }`}>
                  {log.message}
                </span>
                {log.details && (
                  <pre className="mt-1 bg-slate-950/50 p-2 rounded text-slate-400 overflow-x-auto border border-slate-800/50">
                    {typeof log.details === 'object' 
                      ? JSON.stringify(log.details, null, 2) 
                      : String(log.details)
                    }
                  </pre>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default Logger;