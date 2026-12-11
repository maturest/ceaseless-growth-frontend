const isDevelopment = process.env.NODE_ENV === 'development'

// uni-app x 仅支持 development / production 两种编译环境：
// HBuilderX “运行”为 development，“发行”为 production。
const environments = {
  development: {
    apiBaseUrl: 'http://localhost:8000',
  },
  production: {
    // 生产地址待部署方案确认后填写。
    apiBaseUrl: '',
  },
}

const currentEnvironment = isDevelopment ? 'development' : 'production'

export default {
  ...environments[currentEnvironment],
  env: currentEnvironment,
  isDevelopment,
}
