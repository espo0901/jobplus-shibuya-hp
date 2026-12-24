<?php get_header(); ?>

<main class="l-container p-standard-page">
  <?php if (is_singular()) : ?>
    <?php while (have_posts()) : the_post(); ?>
      <article <?php post_class('p-standard-page__entry'); ?>>
        <h1><?php the_title(); ?></h1>
        <?php the_content(); ?>
        <?php wp_link_pages(); ?>
      </article>
    <?php endwhile; ?>
  <?php else : ?>
    <h1>
      <?php if (is_search()) : ?>
        検索結果：<?php echo esc_html(get_search_query(false)); ?>
      <?php elseif (is_archive()) : ?>
        <?php the_archive_title(); ?>
      <?php else : ?>
        投稿一覧
      <?php endif; ?>
    </h1>

    <?php if (have_posts()) : ?>
      <?php while (have_posts()) : the_post(); ?>
        <article <?php post_class('p-standard-page__entry'); ?>>
          <h2><a href="<?php echo esc_url(get_permalink()); ?>"><?php the_title(); ?></a></h2>
          <?php the_excerpt(); ?>
        </article>
      <?php endwhile; ?>
      <?php the_posts_pagination(); ?>
    <?php else : ?>
      <p>該当する投稿はありません。</p>
    <?php endif; ?>
  <?php endif; ?>
</main>

<?php get_footer(); ?>
