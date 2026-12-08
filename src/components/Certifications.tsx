import { Box, Link, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { certifications } from '../i18n/certifications';

export default function Certifications({ verifyLabel }: { verifyLabel: string }) {
    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 2, md: 3 } }}>
            {certifications.map(({ name, issuer, credentialUrl, badge }) => (
                <Box component="article" key={name} sx={{ display: 'flex', flexDirection: 'column', p: 2, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                    <Box component="img" src={badge} alt="" width={80} height={80} sx={{ objectFit: 'contain', mb: 1.5 }} />
                    <Typography component="h3" variant="h6" sx={{ mb: 0.5 }}>{name}</Typography>
                    <Typography color="text.secondary" variant="body2" sx={{ mb: 1 }}>{issuer}</Typography>
                    <Link
                        href={credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${verifyLabel} — ${name}`}
                        variant="body2"
                        underline="always"
                        sx={{ mt: 'auto', display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 1, minHeight: 44, fontWeight: 600, textUnderlineOffset: '4px' }}
                    >
                        {verifyLabel}<ArrowOutwardIcon sx={{ fontSize: 16, flexShrink: 0 }} />
                    </Link>
                </Box>
            ))}
        </Box>
    );
}
