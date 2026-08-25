import React, { useState } from 'react';
import { ArchitectureFlow, ArchitectureNode } from '../../types';
import { ArrowRight, Server, Database, Cloud, Shield, Cpu, RefreshCw } from 'lucide-react';

interface ArchitectureDiagramProps {
  flow: ArchitectureFlow;
  className?: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  flow,
  className = ''
}) => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(flow.nodes[0]);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'client':
        return <Cloud size={16} />;
      case 'api':
        return <Server size={16} />;
      case 'worker':
        return <Cpu size={16} />;
      case 'database':
        return <Database size={16} />;
      case 'cache':
        return <RefreshCw size={16} />;
      default:
        return <Shield size={16} />;
    }
  };

  return (
    <div className={`architecture-container ${className}`}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-4)' }}>
        <div>
          <div className="section-label section-label-emerald" style={{ marginBottom: '0.2rem' }}>
            System Architecture Blueprint
          </div>
          <h4 style={{ color: '#F8FAFC', fontSize: 'var(--text-lg)' }}>{flow.title}</h4>
          <p style={{ color: '#94A3B8', fontSize: 'var(--text-sm)' }}>{flow.description}</p>
        </div>
        <span className="badge badge-emerald">Interactive Inspector</span>
      </div>

      {/* Flow nodes row */}
      <div className="architecture-flow-row">
        {flow.nodes.map((node, index) => {
          const isSelected = selectedNode.id === node.id;
          return (
            <React.Fragment key={node.id}>
              <div
                className={`arch-node ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedNode(node)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedNode(node); }}
              >
                <div className="arch-node-title">
                  <span>{node.label}</span>
                  {getNodeIcon(node.type)}
                </div>
                <div className="arch-node-tech">{node.tech}</div>
              </div>

              {index < flow.nodes.length - 1 && (
                <div className="arch-connector">
                  <ArrowRight size={16} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Node detail inspector panel */}
      {selectedNode && (
        <div
          style={{
            backgroundColor: '#0F172A',
            border: '1px solid #334155',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-4)',
            marginTop: 'var(--space-4)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-4)'
          }}
        >
          <div>
            <div className="flex items-center gap-2" style={{ marginBottom: '0.25rem' }}>
              <span style={{ fontWeight: 600, color: '#F8FAFC', fontSize: 'var(--text-sm)' }}>
                {selectedNode.label}
              </span>
              <span className="badge" style={{ backgroundColor: '#1E293B', color: '#38BDF8', borderColor: '#334155' }}>
                {selectedNode.tech}
              </span>
            </div>
            <p style={{ color: '#CBD5E1', fontSize: 'var(--text-xs)', margin: 0 }}>
              {selectedNode.details}
            </p>
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
            Layer: {selectedNode.sublabel}
          </div>
        </div>
      )}
    </div>
  );
};
