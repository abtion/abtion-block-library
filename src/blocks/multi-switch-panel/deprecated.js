/**
 * WordPress dependencies.
 */
import { InnerBlocks, useBlockProps } from '@wordpress/block-editor';

/**
 * Internal dependencies
 */
import metadata from './block.json';

/**
 * Markup saved before 1.12.1, using the two-hyphen `data-wp-init--setup`
 * directive. WordPress 7.2 no longer runs `data-wp-init` with a suffix, so the
 * current save outputs plain `data-wp-init`. This entry lets the editor
 * migrate existing blocks instead of flagging them as invalid.
 */
const v1 = {
  attributes: metadata.attributes,
  supports: metadata.supports,
  save() {
    const blockProps = useBlockProps.save({
      'data-wp-interactive': 'abtion-block-library/multi-switch-panel',
      'data-wp-init--setup': 'callbacks.setup',
    });

    return (
      <div {...blockProps}>
        <InnerBlocks.Content />
      </div>
    );
  },
};

export default [v1];
