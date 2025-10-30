export const fetchServiceData = async () => {
  try {
    const url = 'https://eterna-cms.elevateventuregroup.com/items/Services?fields=id,title,description,how_it_works,key_benefits,type,keyword,top_treatment,image,status,reviews.id,reviews.title,reviews.description,reviews.person,reviews.rating,faqs.id,faqs.title,faqs.description,articles.id,articles.title,articles.content,articles.author,articles.sub_title,articles.main_image,articles.date_updated,benefits.Benefits_id,gallery.directus_files_id.id,gallery.directus_files_id.title,gallery.directus_files_id.filename_download,gallery.directus_files_id.type,gallery.directus_files_id.filesize,doctors_quote_id.id,doctors_quote_id.title,doctors_quote_id.floating_quote,doctors_quote_id.small_box_left,doctors_quote_id.small_box_right,doctors_quote_id.background_video,doctors_quote_id.testimonial_id.id,doctors_quote_id.testimonial_id.title,doctors_quote_id.testimonial_id.description,doctors_quote_id.testimonial_id.doctor.name,doctors_quote_id.testimonial_id.doctor.title,doctors_quote_id.testimonial_id.doctor.image&limit=1';
    const res = await fetch(url);
    const json = await res.json();
    return json.data && json.data.length > 0 ? json.data[0] : null;
  } catch (error) {
    console.error('Error fetching service data:', error);
    return null;
  }
};

