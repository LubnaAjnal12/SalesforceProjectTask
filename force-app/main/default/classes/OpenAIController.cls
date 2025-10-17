public with sharing class OpenAIController {
    public OpenAIController() {}

    @AuraEnabled(cacheable=false)
    public static String getGroqResponse(String userPrompt) {
        //Groq API key
        String apiKey = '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';

        try {
            Http http = new Http();
            HttpRequest req = new HttpRequest();

            // Groq API endpoint
            req.setEndpoint('https://api.groq.com/openai/v1/chat/completions');
            req.setMethod('POST');
            req.setHeader('Content-Type', 'application/json');
            req.setHeader('Authorization', 'Bearer ' + apiKey);

            // request body format
            Map<String, Object> requestBody = new Map<String, Object>();
            requestBody.put('model', 'llama-3.1-8b-instant'); // You can also try llama3-70b-8192

            // Add user message
            List<Object> messages = new List<Object>();
            messages.add(new Map<String, Object>{
                'role' => 'user',
                'content' => userPrompt
            });
            requestBody.put('messages', messages);

            req.setBody(JSON.serialize(requestBody));

            // Send the request
            HttpResponse res = http.send(req);

            if (res.getStatusCode() == 200) {
                // Parse response JSON
                Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
                List<Object> choices = (List<Object>) responseMap.get('choices');
                if (!choices.isEmpty()) {
                    Map<String, Object> firstChoice = (Map<String, Object>) choices[0];
                    Map<String, Object> message = (Map<String, Object>) firstChoice.get('message');
                    return (String) message.get('content');
                } else {
                    return 'No response from Groq.';
                }
            } else {
                return 'Error: ' + res.getStatusCode() + ' - ' + res.getBody();
            }
        } catch (Exception e) {
            return 'Exception: ' + e.getMessage();
        }
    }
}
