module.exports = {
    apps : [
        {
            name : "react-swyp-team02-moit",
            script: "pnpm", /** 앱 실행 스크립트 */
            args : "preview",
            autorestart : false, /** 프로세스 실패 시 자동으로 재시작 할지 여부 */
            watch: false, /** 파일이 변경 되었을 때 재시작 할지 여부  */
            env_production : {
                NODE_ENV : "production",
                PORT: 3002,
            }
        },
    ]
}