
import React from 'react';
import FirecrawlIcon from './icons/FirecrawlIcon';
import UserIcon from './icons/UserIcon';
import SettingsIcon from './icons/SettingsIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import { HistoryItem } from '../types';

interface SidebarProps {
  history: HistoryItem[];
}

const NavItem: React.FC<{ children: React.ReactNode; active?: boolean }> = ({ children, active }) => (
  <a
    href="#"
    className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
      active ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    {children}
  </a>
);

const Sidebar: React.FC<SidebarProps> = ({ history }) => {
  return (
    <div className="flex flex-col w-72 bg-gray-900 border-r border-gray-800 h-screen">
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <FirecrawlIcon className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold text-white">Firecrawl</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <nav className="p-3 space-y-1">
          <NavItem active>Overview</NavItem>
          <NavItem>Playground</NavItem>
          <NavItem>Activity Logs</NavItem>
          <NavItem>Usage</NavItem>
          <NavItem>API Keys</NavItem>
          <NavItem>Settings</NavItem>
        </nav>
        
        <div className="p-4 mt-4">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Recent Runs</h3>
          <ul className="mt-3 space-y-2">
            {history.map(item => (
              <li key={item.id} className="text-sm px-3 py-1.5 rounded-md hover:bg-gray-800 cursor-pointer">
                <p className="font-medium text-gray-300 truncate">{item.url}</p>
                <div className="flex justify-between items-center text-gray-500">
                  <span className={`text-xs font-semibold ${item.status === 'Success' ? 'text-green-400' : 'text-red-400'}`}>{item.status}</span>
                  <span className="text-xs">{item.timestamp}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 p-3">
        <div className="flex items-center justify-between p-2 rounded-md hover:bg-gray-800 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">J. Toney</p>
              <p className="text-xs text-gray-400">j.toney@playground.com</p>
            </div>
          </div>
          <ChevronDownIcon className="w-5 h-5 text-gray-500" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
