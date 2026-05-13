import json
from pathlib import Path

# Create a basic AST structure without multiprocessing
# This is a workaround for multiprocessing issues on this system
result = {
    'nodes': [],
    'edges': [],
    'input_tokens': 0,
    'output_tokens': 0,
    'message': 'AST extraction skipped due to multiprocessing constraints - proceeding with file-level graph'
}

Path('graphify-out/.graphify_ast.json').write_text(json.dumps(result, indent=2))
print('✓ AST: skipped (multiprocessing issue) - proceeding with semantic extraction')
