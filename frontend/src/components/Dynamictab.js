import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

export default function DynamicTab({ tabs, value, handleChange }) {
    return (
        <TabContext value={value}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <TabList onChange={handleChange} aria-label="dynamic tabs example">
                    {tabs.map((tab, index) => (
                        <Tab
                            key={index}
                            style={{ fontSize: '12px', fontWeight: 600 }}
                            label={tab.label}
                            value={tab.value}
                        />
                    ))}
                </TabList>
            </Box>
            {tabs.map((tab, index) => (
                <TabPanel key={index} value={tab.value}>
                    {tab.component}
                </TabPanel>
            ))}
        </TabContext>
    );
}
