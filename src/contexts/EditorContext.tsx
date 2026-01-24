import { createContext, useContext, useState, ReactNode } from 'react';

interface EditorContextType {
  insertImage: (url: string) => void;
  setInsertImageCallback: (callback: ((url: string) => void) | null) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

/**
 * Editor Context Provider
 * 
 * Provides a way to insert images into the editor from external components.
 */
export const EditorProvider = ({ children }: { children: ReactNode }) => {
  const [insertImageCallback, setInsertImageCallback] = useState<((url: string) => void) | null>(null);

  const insertImage = (url: string) => {
    if (insertImageCallback) {
      insertImageCallback(url);
    }
  };

  const setInsertImageCallbackHandler = (callback: ((url: string) => void) | null) => {
    setInsertImageCallback(callback);
  };

  return (
    <EditorContext.Provider
      value={{
        insertImage,
        setInsertImageCallback: setInsertImageCallbackHandler,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

/**
 * Hook to use Editor Context
 */
export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider');
  }
  return context;
};
