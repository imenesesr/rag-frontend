import React, { useState, useEffect } from 'react';
import { FileText, RefreshCw, Calendar, HardDrive } from 'lucide-react';
import { ApiService } from '../services/api';

interface DocumentListProps {
  userId: string;
  refreshTrigger: number;
}

export const DocumentList: React.FC<DocumentListProps> = ({ userId, refreshTrigger }) => {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      setError(null);
      const docs = await ApiService.getDocuments(userId);
      setDocuments(docs);
    } catch (err) {
      setError('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, [userId, refreshTrigger]);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg p-4">
              <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-500 mb-2">
          <FileText size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">{error}</p>
        </div>
        <button
          onClick={loadDocuments}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">
          Your Documents ({documents.length})
        </h3>
        <button
          onClick={loadDocuments}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Documents */}
      {documents.length === 0 ? (
        <div className="text-center py-8">
          <FileText size={32} className="mx-auto text-gray-300 mb-2" />
          <p className="text-sm text-gray-500">No documents uploaded yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {documents.map((doc, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start gap-3">
                <FileText size={16} className="text-blue-600 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {doc.name || `Document ${index + 1}`}
                  </p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    {doc.uploadDate && (
                      <div className="flex items-center gap-1">
                        <Calendar size={10} />
                        <span>{new Date(doc.uploadDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    {doc.size && (
                      <div className="flex items-center gap-1">
                        <HardDrive size={10} />
                        <span>{formatFileSize(doc.size)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};