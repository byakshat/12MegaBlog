import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="max-w-3xl mx-auto">
                    <div className="relative mb-6 w-full overflow-hidden rounded-xl border border-ink-100 bg-ink-50">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="w-full max-h-[480px] object-cover"
                        />

                        {isAuthor && (
                            <div className="absolute right-4 top-4 flex gap-2 rounded-full bg-ink-900/60 p-1.5 backdrop-blur">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-moss-500 hover:bg-moss-600" className="shadow-none">
                                        Edit
                                    </Button>
                                </Link>
                                <Button
                                    bgColor="bg-brick-500 hover:bg-brick-600"
                                    className="shadow-none"
                                    onClick={deletePost}
                                >
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="mb-6 w-full">
                        <h1 className="font-display text-3xl font-semibold text-ink-900">{post.title}</h1>
                    </div>
                    <div className="browser-css">{parse(post.content)}</div>
                </div>
            </Container>
        </div>
    ) : null;
}