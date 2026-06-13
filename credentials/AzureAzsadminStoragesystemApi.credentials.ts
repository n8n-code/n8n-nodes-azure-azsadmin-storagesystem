import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminStoragesystemApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminStoragesystemApi';

        displayName = 'Azure Azsadmin Storagesystem API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminStoragesystem/azure-azsadmin-storagesystem.png', dark: 'file:../nodes/AzureAzsadminStoragesystem/azure-azsadmin-storagesystem.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Storagesystem API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
