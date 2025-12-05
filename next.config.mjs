/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: true,
    // output: 'export', => 동적 페이지 배포시 (boardId, ssr 등) 정적 out 폴더 export 불가. 
};

export default nextConfig;
