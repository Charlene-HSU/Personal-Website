## How it works

1. **Log behavior**: the LogPlayerAction plugin records 27 kinds of player actions (placing and breaking blocks, crafting, teleporting, chatting and more), grouped by time window, into MySQL or SQLite.
2. **Cluster and label**: K-Means groups players after feature engineering (cleaning, scaling), and each cluster gets a player type.
3. **Classify players**: an MLP classifier trained on those labels sorts players into types such as builder, explorer, survivor and redstone, and is exported to ONNX.
4. **Predict load**: the MLR Load Predictor plugin loads the model on the server and uses multiple linear regression to estimate how the player mix affects energy use.
5. **Adjust resources**: the Orchestrator plugin (Paper and Velocity) combines MLP and LSTM predictions to scale server resources.

For testing, a Node.js Player Simulator runs a reproducible swarm of player types for five days.

## Competitions

The system was used for the 2025 and 2026 Taiwan International Science Fair, and was my research topic in the Young Scientists Development Program.
