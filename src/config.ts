import yaml from 'js-yaml';
import { readFileSync } from 'fs';
import { get, set } from 'lodash';

export class Config {
    private static instance: Config;
    private config: any;

    private constructor() {}

    public static getValue(setting: string): string|number|null
    {
        if (!Config.instance) {
            Config.instance = new Config();
            Config.instance.loadConfig();
        }

        return get(Config.instance.config, setting, null);
    }

    private loadConfig() {
        try {
            const fileContents = readFileSync(__dirname + '/.env.yaml', 'utf8');
            this.config = yaml.load(fileContents);
        } catch (error) {
            console.error('Error loading config:', error);
            this.config = {};
        }
    }
}

