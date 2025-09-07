
'use client'; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import AssessmentIcon from '@mui/icons-material/Assessment';

export default function Sidebar() {
  const pathname = usePathname();
  
  console.log('Sidebar is running in the browser. Current Path:', pathname);

  const navItems = [
    { text: 'Report 1', path: '/report1' },
    { text: 'Report 2', path: '/report2' },
    { text: 'Report 3', path: '/report3' },
  ];

  return (
    <div>
      <List>
        {navItems.map((item) => {
          const isSelected = pathname.startsWith(item.path);

          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                href={item.path}
                selected={isSelected}
              >
                <ListItemIcon>
                  <AssessmentIcon />
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </div>
  );
}