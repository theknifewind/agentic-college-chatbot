import { queryKnowledgeBase } from './src/services/rag.service.ts';

async function test() {
    console.log("Starting test...");
    try {
        const res = await queryKnowledgeBase([{ role: 'user', content: 'Hello' }]);
        console.log("Success:", res);
    } catch (e) {
        console.error("Caught in wrapper:", e);
    }
}
test();
