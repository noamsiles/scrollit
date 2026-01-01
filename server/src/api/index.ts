import axios from 'axios';

const createReq = (baseUrl: string, config: Record<string, any>) =>
	axios.create({
		baseURL: baseUrl,
		timeout: 15000,
		...config,
	});

export default createReq;
