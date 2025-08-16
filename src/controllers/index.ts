import {  Request, Response } from 'express';
import Express from 'express';

const application = Express();

application.get('/', (req: Request, res: Response) => {
    res.json('Hello World!');
});

application.listen(3000, () => {
    console.log('Server is running on port 3000');
});
