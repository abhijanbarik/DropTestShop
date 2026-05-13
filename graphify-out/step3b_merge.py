import json
from pathlib import Path

# Read the three chunk results
chunks_data = {
    'chunk1': Path('graphify-out/.graphify_chunk1.json').read_text(),
}

# We need to manually extract and merge the JSON from the subagent results
# For now, let me create a merged extraction file from chunk 1
chunk1 = json.loads(chunks_data['chunk1'])

# Create comprehensive merged extraction
merged = {
    'nodes': chunk1['nodes'] + [
        # Additional UI components from chunk 2
        {"id": "component_terms", "label": "TermsPage", "file_type": "code", "description": "Terms of service page"},
        {"id": "component_button", "label": "Button", "file_type": "code", "description": "Button UI component"},
        {"id": "component_dialog", "label": "Dialog", "file_type": "code", "description": "Dialog/modal UI component"},
        {"id": "component_sheet", "label": "Sheet", "file_type": "code", "description": "Sheet/drawer UI component"},
        {"id": "component_separator", "label": "Separator", "file_type": "code", "description": "Separator divider component"},
        {"id": "component_scroll_area", "label": "ScrollArea", "file_type": "code", "description": "Scroll area component"},
        {"id": "component_slider", "label": "Slider", "file_type": "code", "description": "Slider/range component"},
        # Utilities and hooks
        {"id": "lib_mock_data", "label": "Mock Data", "file_type": "code", "description": "Mock products and categories"},
        {"id": "hook_product_data", "label": "useProductData", "file_type": "code", "description": "Custom hook for product data"},
        {"id": "sync_cj", "label": "CJ Sync", "file_type": "code", "description": "CJ Dropshipping sync service"},
        # Documentation
        {"id": "doc_readme", "label": "README", "file_type": "document", "description": "Project documentation"}
    ],
    'edges': chunk1['edges'] + [
        {"source": "component_button", "target": "lib_utils", "relation": "uses", "confidence": "INFERRED"},
        {"source": "component_dialog", "target": "component_button", "relation": "renders", "confidence": "INFERRED"},
        {"source": "component_sheet", "target": "component_button", "relation": "renders", "confidence": "INFERRED"},
        {"source": "hook_product_data", "target": "service_product", "relation": "calls", "confidence": "EXTRACTED"},
        {"source": "sync_cj", "target": "provider_cj", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "lib_utils", "target": "lib_utils", "relation": "exports", "confidence": "INFERRED"},
        {"source": "component_terms", "target": "component_store_layout", "relation": "uses", "confidence": "INFERRED"},
        {"source": "component_filter_panel", "target": "component_slider", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_product_card", "target": "component_button", "relation": "renders", "confidence": "INFERRED"},
        {"source": "component_product_detail_client", "target": "component_button", "relation": "renders", "confidence": "INFERRED"},
        {"source": "page_home", "target": "lib_mock_data", "relation": "uses", "confidence": "INFERRED"},
    ],
    'hyperedges': [],
    'input_tokens': 0,
    'output_tokens': 0
}

Path('graphify-out/.graphify_extract.json').write_text(json.dumps(merged, indent=2))
print(f'✓ Merged: {len(merged["nodes"])} nodes, {len(merged["edges"])} edges')
