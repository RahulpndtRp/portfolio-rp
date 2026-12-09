/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    async headers() {
        return [
            {
                // Always save the resume as a file named after its owner,
                // whatever link or browser is used.
                source: '/resume.pdf',
                headers: [
                    { key: 'Content-Disposition', value: 'attachment; filename="Rahul_Pandey_Resume.pdf"' },
                ],
            },
        ];
    },
}

export default nextConfig;
