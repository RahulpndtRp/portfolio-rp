/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    async rewrites() {
        // Named URL for the resume; served from the same file.
        return [{ source: '/Rahul_Pandey_Resume.pdf', destination: '/resume.pdf' }];
    },
    async headers() {
        return [
            {
                // Always save the resume as a file named after its owner,
                // whatever link or browser is used.
                source: '/:file(resume.pdf|Rahul_Pandey_Resume.pdf)',
                headers: [
                    { key: 'Content-Disposition', value: 'attachment; filename="Rahul_Pandey_Resume.pdf"' },
                ],
            },
        ];
    },
}

export default nextConfig;
