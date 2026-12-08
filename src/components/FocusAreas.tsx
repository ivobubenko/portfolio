import { Box, Typography } from '@mui/material';
import type { PortfolioContent } from '../i18n/portfolio';

export default function FocusAreas({ areas }: { areas: PortfolioContent['focusAreas'] }) {
    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' }, gap: { xs: 3, sm: 4 } }}>
            {areas.map(({ title, description }) => (
                <Box key={title} sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2 }}>
                    <Typography component="h3" variant="h6" sx={{ mb: 1 }}>{title}</Typography>
                    <Typography color="text.secondary">{description}</Typography>
                </Box>
            ))}
        </Box>
    );
}
