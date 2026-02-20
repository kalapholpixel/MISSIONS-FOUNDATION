'use client';

import { useEffect, useState } from 'react';
import { SiteContent, defaultContent } from '@/lib/siteContent';

type EditPath = string[];

export default function AdminDashboard() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [editPath, setEditPath] = useState<EditPath>(['home', 'hero', 'headline']);
  const [hasChanges, setHasChanges] = useState(false);

  // Fetch content on load
  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/content');
      if (response.ok) {
        const data = await response.json();
        setContent(data);
      }
    } catch (error) {
      console.error('Error fetching content:', error);
      setMessage('Error loading content');
    } finally {
      setLoading(false);
    }
  };

  const saveContent = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      if (response.ok) {
        setMessage('✓ Content saved successfully!');
        setHasChanges(false);
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Error saving content');
      }
    } catch (error) {
      console.error('Error saving content:', error);
      setMessage('Error saving content');
    } finally {
      setSaving(false);
    }
  };

  const resetContent = () => {
    if (confirm('Are you sure? This will reset all changes.')) {
      setContent(defaultContent);
      setHasChanges(true);
      setMessage('Reset to default content');
    }
  };

  const updateValue = (value: string) => {
    const newContent = JSON.parse(JSON.stringify(content));
    let target = newContent;
    
    for (let i = 0; i < editPath.length - 1; i++) {
      target = target[editPath[i]];
    }
    
    target[editPath[editPath.length - 1]] = value;
    setContent(newContent);
    setHasChanges(true);
  };

  const updateArrayItem = (index: number, field: string, value: string) => {
    const newContent = JSON.parse(JSON.stringify(content));
    let target = newContent;
    
    for (let i = 0; i < editPath.length - 1; i++) {
      target = target[editPath[i]];
    }
    
    const arrayKey = editPath[editPath.length - 1];
    target[arrayKey][index][field] = value;
    setContent(newContent);
    setHasChanges(true);
  };

  const getValue = (): any => {
    let target: any = content;
    for (const key of editPath) {
      target = target[key];
    }
    return target;
  };

  if (loading) {
    return <div className="p-8 text-center">Loading content...</div>;
  }

  const currentValue = getValue();
  const isArray = Array.isArray(currentValue);
  const isString = typeof currentValue === 'string';
  const isNumber = typeof currentValue === 'number';

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">Content Management</h1>

        {message && (
          <div className={`mb-6 p-4 rounded ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Sections</h2>
              <div className="space-y-2">
                <Section title="General" sections={['siteName', 'siteDescription']} editPath={editPath} setEditPath={setEditPath} />
                <Section title="Navigation" sections={['nav']} editPath={editPath} setEditPath={setEditPath} />
                <Section title="Home" sections={['home']} editPath={editPath} setEditPath={setEditPath} />
                <Section title="About" sections={['about']} editPath={editPath} setEditPath={setEditPath} />
                <Section title="Contact" sections={['contact']} editPath={editPath} setEditPath={setEditPath} />
                <Section title="Donate" sections={['donate']} editPath={editPath} setEditPath={setEditPath} />
                <Section title="Footer" sections={['footer']} editPath={editPath} setEditPath={setEditPath} />
              </div>
            </div>
          </div>

          {/* Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Edit Content</h2>

              {isArray ? (
                <div className="space-y-8">
                  {currentValue.map((item: any, index: number) => (
                    <div key={index} className="border-l-4 border-primary pl-6 pb-6 border-b">
                      <h3 className="text-lg font-semibold mb-4 text-gray-700">Item {index + 1}</h3>
                      <div className="space-y-4">
                        {Object.entries(item).map(([key, val]: [string, any]) => (
                          <div key={key}>
                            <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </label>
                            {typeof val === 'string' ? (
                              val.includes('\n') ? (
                                <textarea
                                  value={val}
                                  onChange={(e) => updateArrayItem(index, key, e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                  rows={3}
                                />
                              ) : (
                                <input
                                  type="text"
                                  value={val}
                                  onChange={(e) => updateArrayItem(index, key, e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                              )
                            ) : typeof val === 'number' ? (
                              <input
                                type="number"
                                value={val}
                                onChange={(e) => updateArrayItem(index, key, e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                              />
                            ) : (
                              <input
                                type="text"
                                value={JSON.stringify(val)}
                                onChange={(e) => updateArrayItem(index, key, e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : isString ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {editPath[editPath.length - 1].replace(/([A-Z])/g, ' $1')}
                  </label>
                  {currentValue.includes('\n') ? (
                    <textarea
                      value={currentValue}
                      onChange={(e) => updateValue(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={6}
                    />
                  ) : (
                    <input
                      type="text"
                      value={currentValue}
                      onChange={(e) => updateValue(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  )}
                </div>
              ) : isNumber ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {editPath[editPath.length - 1]}
                  </label>
                  <input
                    type="number"
                    value={currentValue}
                    onChange={(e) => updateValue(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              ) : (
                <div className="bg-gray-100 p-4 rounded text-gray-600">
                  <p>Select a specific field to edit from the left menu.</p>
                </div>
              )}

              {/* Save Buttons */}
              <div className="mt-8 flex gap-4">
                <button
                  onClick={saveContent}
                  disabled={!hasChanges || saving}
                  className="px-6 py-2 bg-primary text-white rounded font-semibold hover:bg-blue-600 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={resetContent}
                  className="px-6 py-2 bg-gray-300 text-gray-700 rounded font-semibold hover:bg-gray-400"
                >
                  Reset to Default
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SectionProps {
  title: string;
  sections: string[];
  editPath: EditPath;
  setEditPath: (path: EditPath) => void;
}

function Section({ title, sections, editPath, setEditPath }: SectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 font-medium text-gray-700"
      >
        {title} {expanded ? '▼' : '▶'}
      </button>
      {expanded && (
        <div className="ml-4 space-y-1 mt-1">
          {sections.map((section) => (
            <SectionItems
              key={section}
              section={section}
              path={[section]}
              editPath={editPath}
              setEditPath={setEditPath}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface SectionItemsProps {
  section: string;
  path: EditPath;
  editPath: EditPath;
  setEditPath: (path: EditPath) => void;
  content?: any;
}

function SectionItems({ section, path, editPath, setEditPath, content }: SectionItemsProps) {
  const [expanded, setExpanded] = useState(false);

  // For simple navigation, just make it a clickable item
  const isSimple = !content || typeof content !== 'object' || Array.isArray(content);

  if (isSimple) {
    return (
      <button
        onClick={() => setEditPath(path)}
        className={`w-full text-left px-3 py-2 rounded text-sm ${
          editPath.join('.') === path.join('.') ? 'bg-primary text-white' : 'hover:bg-gray-100'
        }`}
      >
        {section}
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-sm"
      >
        {section} {expanded ? '▼' : '▶'}
      </button>
      {expanded && (
        <div className="ml-3 space-y-1 mt-1">
          {Object.keys(content || {}).map((key) => (
            <button
              key={key}
              onClick={() => setEditPath([...path, key])}
              className={`w-full text-left px-3 py-2 rounded text-sm ${
                editPath.join('.') === [...path, key].join('.') ? 'bg-primary text-white' : 'hover:bg-gray-100'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
