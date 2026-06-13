import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminStoragesystem implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Storagesystem',
                name: 'N8nDevAzureAzsadminStoragesystem',
                icon: { light: 'file:./azure-azsadmin-storagesystem.png', dark: 'file:./azure-azsadmin-storagesystem.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Storage system operation endpoints and objects.',
                defaults: { name: 'Azure Azsadmin Storagesystem' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminStoragesystemApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
