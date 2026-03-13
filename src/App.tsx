import { useState } from 'react';
import { SpotlightInput } from './spotlight-input';

export function App() {
    const [value, setValue] = useState('');

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f5f6f7',
            padding: 24,
        }}>
            <div style={{ width: '100%', maxWidth: 640 }}>
                <SpotlightInput
                    block
                    value={value}
                    onChange={(_, { value: v }) => setValue(v)}
                    onClear={() => setValue('')}
                    onSubmit={() => alert(`Поиск: ${value}`)}
                />
            </div>
        </div>
    );
}
