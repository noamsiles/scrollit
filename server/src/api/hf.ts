import { InferenceClient } from '@huggingface/inference';
import config from '../config/index.js';

let hfClient: InferenceClient | null = null;

const getHFClient = () => {
	if (hfClient) return hfClient;

	const token = config.hfAPIKey;
	if (!token) throw new Error('HF_TOKEN is missing');

	hfClient = new InferenceClient(token);
	return hfClient;
};

export default getHFClient;
