import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';
import { ChatMessage as ChatMessageType, Source } from '../types';

interface ChatMessageProps {
  message: ChatMessageType;
}

const SourceCard: React.FC<{ source: Source; type: 'primary' | 'linked' }> = ({ source, type }) => (
  <div className={`p-2 rounded-lg border text-xs flex items-center gap-2 ${
    type === 'primary' 
      ? 'bg-blue-50 border-blue-200 text-blue-800' 
      : 'bg-gray-50 border-gray-200 text-gray-600'
  }`}>
    <FileText size={12} />
    <span className="font-medium">{source.document_name}</span>
    <span className="text-gray-500">Page {source.page_number}</span>
    <ExternalLink size={10} className="ml-auto opacity-60" />
  </div>
);

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className="space-y-4">
      {/* User Message */}
      <div className="flex justify-end">
        <div className="max-w-[80%] bg-blue-600 text-white p-3 rounded-2xl rounded-br-md">
          <p className="text-sm">{message.message}</p>
          <span className="text-xs opacity-75 mt-1 block">
            {message.timestamp.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* AI Response */}
      {message.isLoading ? (
        <div className="flex justify-start">
          <div className="max-w-[80%] bg-gray-100 p-3 rounded-2xl rounded-bl-md">
            <div className="flex items-center gap-2">
              <div className="animate-pulse flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-xs text-gray-500">AI is thinking...</span>
            </div>
          </div>
        </div>
      ) : message.response && (
        <div className="flex justify-start">
          <div className="max-w-[80%] space-y-3">
            <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-md">
              <p className="text-sm text-gray-800 leading-relaxed">{message.response}</p>
              <span className="text-xs text-gray-500 mt-2 block">
                {message.timestamp.toLocaleTimeString()}
              </span>
            </div>

            {/* Sources */}
            {(message.sources?.length || message.linked_sources?.length) && (
              <div className="space-y-2">
                {message.sources && message.sources.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 mb-1">Primary Sources</h4>
                    <div className="space-y-1">
                      {message.sources.map((source, idx) => (
                        <SourceCard key={idx} source={source} type="primary" />
                      ))}
                    </div>
                  </div>
                )}

                {message.linked_sources && message.linked_sources.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 mb-1">Related Sources</h4>
                    <div className="space-y-1">
                      {message.linked_sources.map((source, idx) => (
                        <SourceCard key={idx} source={source} type="linked" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};