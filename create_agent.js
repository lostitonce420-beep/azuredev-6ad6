import { DefaultAzureCredential } from "@azure/identity";
import { AIProjectClient } from "@azure/ai-projects";

const projectEndpoint = "https://livenovaura-resource.services.ai.azure.com/api/projects/livenovaura";
const agentName = "<your-agent-name>";
const modelDeploymentName = "<your-model-deployment-name>";

// Create AI Project client
const projectClient = new AIProjectClient(projectEndpoint, new DefaultAzureCredential());

async function main() {

  // Creates agent version if agent is new or parameters have changed
  const agent = await projectClient.agents.createVersion(agentName, {
    kind: "prompt",
    model: modelDeploymentName,
    instructions: "You are a helpful assistant that answers general questions",
  });
  console.log("Agent created - name:", agent.name, " id:", agent.id);

  // Use the created agent to generate a response
  const openAIClient = projectClient.getOpenAIClient();

  const response = await openAIClient.responses.create(
    {
      input: [{ role: "user", content: "Tell me a one line story" }],
    },
    {
      body: { agent_reference: { name: agent.name, type: "agent_reference" } },
    },
  );
  console.log("\nResponse output:");
  console.log(response.output_text);
}

main();
